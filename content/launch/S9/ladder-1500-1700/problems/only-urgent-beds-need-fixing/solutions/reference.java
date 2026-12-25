import java.io.*;
import java.util.*;

public class Main {
    static int minSwaps(int n, int[] to, int[] urgent) {
        int[] hot = new int[n + 1];
        for (int bed : urgent) hot[bed] = 1;
        boolean[] seen = new boolean[n + 1];
        int total = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int bed = start, length = 0, c = 0;
            while (!seen[bed]) {
                seen[bed] = true;
                length++;
                c += hot[bed];  // viz: walk
                bed = to[bed - 1];
            }
            total += Math.min(c, length - 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] to = new int[n], urgent = new int[k];
        for (int i = 0; i < n; i++) to[i] = in.nextInt();
        for (int i = 0; i < k; i++) urgent[i] = in.nextInt();
        System.out.println(minSwaps(n, to, urgent));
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
