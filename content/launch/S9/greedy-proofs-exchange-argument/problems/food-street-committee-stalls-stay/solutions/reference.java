import java.io.*;
import java.util.*;

public class Main {
    // booking i holds a spot on [s[i], e[i]); c[i] = 1 cannot be refused
    static int fewestRefused(int k, int[] s, int[] e, int[] c) {
        int n = s.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(s[a], s[b]));
        PriorityQueue<int[]> ends = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<int[]> optional = new PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));
        boolean[] gone = new boolean[n];
        int active = 0, refused = 0;
        for (int i : order) {
            while (!ends.isEmpty() && ends.peek()[0] <= s[i])
                if (!gone[ends.poll()[1]]) active--;
            ends.add(new int[] {e[i], i});
            if (c[i] == 0) optional.add(new int[] {e[i], i});
            active++;  // viz: book
            if (active > k) {
                if (optional.isEmpty() || optional.peek()[0] <= s[i]) return -1;
                gone[optional.poll()[1]] = true;
                active--; refused++;  // viz: refuse
            }
        }
        return refused;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] s = new int[n], e = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(fewestRefused(k, s, e, c));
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
