import java.io.*;
import java.util.*;

public class Main {
    static long totalLaps(int n, int L, int[] d) {
        int[] s = d.clone();
        Arrays.sort(s);
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = s[i] % L;
        Arrays.sort(order);
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (size == 0 || order[size - 1] != order[i]) order[size++] = order[i];
        }
        int[] tree = new int[size + 1];
        long total = 0, lapsBefore = 0;
        for (int seen = 0; seen < n; seen++) {
            long laps = s[seen] / L;
            int rest = s[seen] % L;
            int k = Arrays.binarySearch(order, 0, size, rest) + 1;
            int atMost = 0;
            for (int i = k; i > 0; i &= i - 1) atMost += tree[i];
            total += seen * laps - lapsBefore - (seen - atMost);  // viz: add
            lapsBefore += laps;
            for (int i = k; i <= size; i += i & -i) tree[i]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(totalLaps(n, L, d));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
