import java.io.*;
import java.util.*;

public class Main {
    static int minEffort(int[] moves, int p) {
        int n = moves.length, total = 0;
        for (int b = 0; b < 30; b++) {
            int c = 0;
            for (int x : moves) c += (x >> b) & 1;
            if (c > 0) total += Math.min(n - c, p);  // viz: move
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int p = in.nextInt();
        int[] moves = new int[n];
        for (int i = 0; i < n; i++) moves[i] = in.nextInt();
        System.out.println(minEffort(moves, p));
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
